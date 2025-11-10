import type React from 'react'
import { BsThreeDotsVertical } from 'react-icons/bs'
import {
  LuDownload,
  LuFilter,
  LuPlus,
  LuSearch,
  LuUpload
} from 'react-icons/lu'

interface TableDashBoardProps {
  nameTable: string
  numberRows: number
  numberColumns: number
  dataTable: unknown[]
}

export default function TableDashBoard () {
  return (
    <main className='relative top-0 w-full justify-between pr-3 my-4'>
      <section className='flex justify-between'>
        {/*Aqui vamos a simular el header*/}
        <div className='flex flex-col w-3/12'>
          <div className='flex items-center gap-1.5'>
            <h3>Nombre de tabla</h3>
            <p className='bg-gray-700 rounded-xl px-1 py-0.5'>150 filas</p>
          </div>
          <p className='text-left'>5 columnas</p>
        </div>
        <div className='flex w-[22rem] justify-between'>
          {/*Aqui van botones de acciones*/}
          <Boton icon={<LuUpload size={20} />} content='Importar' />
          <Boton icon={<LuDownload size={20} />} content='Exportar' />
          <Boton icon={<BsThreeDotsVertical size={20} />} />
        </div>
      </section>
      <section className='flex gap-4 w-full'>
        {' '}
        {/*Esta la vamos a usar para las acciones de busqueda y mas*/}
        <InputText
          placeholder='Busca registrros'
          icon={<LuSearch size={20} />}
          otherProperty='w-sm'
        />
        <div className='flex gap-4'>
          <button className='flex items-center gap-2'>
            <span className='text-lg'>
              <LuFilter size={24} />
            </span>
            <span>Filtro</span>
          </button>
          <button className='flex items-center gap-2'>
            <span className='text-lg'>
              <LuPlus size={24} />
            </span>
            <span>Agregar</span>
          </button>
        </div>
      </section>
    </main>
  )
}

interface BotonProps {
  icon?: React.ReactNode
  content?: string
}

function Boton ({ icon, content }: BotonProps) {
  return (
    <button className='flex items-center gap-2 px-3 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition'>
      {icon && <span className='text-lg'>{icon}</span>}
      {content && <span>{content}</span>}
    </button>
  )
}

interface InputProps {
  icon?: React.ReactNode
  placeholder: string
  otherProperty?: string
}

function InputText ({ icon, placeholder, otherProperty }: InputProps) {
  return (
    <div
      className={`flex p-1 bg-gray-600 rounded-xl items-center gap-2 
      focus-within:outline focus-within:outline-2 focus-within:outline-blue-400
      ${otherProperty ?? ''}
      `}
    >
      {icon && <span className='text-lg ml-2'>{icon}</span>}
      <input
        type='text'
        placeholder={placeholder}
        className='outline-none bg-transparent text-white placeholder-gray-300'
      />
    </div>
  )
}
