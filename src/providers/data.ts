import { BACKEND_BASE_URL } from "@/constants"
import { ListResponse } from "@/types"
import {createDataProvider, CreateDataProviderOptions} from "@refinedev/rest"

if(!BACKEND_BASE_URL){
  throw new Error('BACKEND_BASE_URL is not configured. Please set VITE_BACKEND_BASE_URL in your .env file.')
}

const options:CreateDataProviderOptions ={
  getList:{
    // getEndpoint define que URL exacta debe llamar
    // Recibe el nombre del recurso (ejemplo: subjects) y devuelve la ruta
    getEndpoint: ({resource})=>resource,

    buildQueryParams: async ({resource, pagination, filters})=>{
      // currentPage se pasa en automático desde el componente gracias al hook useTable
      const page = pagination?.currentPage ?? 1
      const pageSize = pagination?.pageSize ?? 10
      const params: Record<string,string|number> = {page, limit: pageSize}

      filters?.forEach((filter)=>{
        const field = 'field' in filter ? filter.field : ''
        const value = String(filter.value)

        if(resource === 'subjects'){
          if(field === 'department') params.department = value
          if(field === 'name' || field == 'code') params.search = value
        }
      })

      return params
    },

    // Esta funcion toma la respuesta cruda, extrae el json y devuelve solo la parte payload.data
    mapResponse: async (response)=>{
      const payload:ListResponse = await response.clone().json()
      return payload.data ?? []
    },

    // Obtiene el total de registros para la paginacion de la tabla de refine
    getTotalCount: async (response) =>{
      const payload:ListResponse = await response.clone().json()

      return payload.pagination?.total ?? payload.data?.length ?? 0
    }
  }
}

const {dataProvider} =createDataProvider(BACKEND_BASE_URL, options)

export {dataProvider}
