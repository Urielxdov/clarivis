import React, { useState } from 'react'
import { BsTable } from 'react-icons/bs'
import { FaCode, FaCog, FaEye } from 'react-icons/fa'
import { LuNetwork } from 'react-icons/lu'

export default function Menu () {
  const [activeSection, setActiveSection] = useState('Tablas')
  const [tables, setTables] = useState()

  return (
    <aside className='fixed border-r left-0 top-0 h-screen flex flex-col bg-gray-900 text-white'>
      <div className='flex flex-col items-center gap-1 py-4'>
        <FaEye size={40} className='text-blue-400' />
        <h2 className='font-bold text-xl'>Clarivs</h2>
        <p className='text-gray-400 text-sm'>DB Platform</p>
      </div>
      <div className='border-t p-2'>
        {/* Apartados del menú */}
        <MenuItem
          icon={<BsTable size={20} />}
          text='Tablas'
          active={activeSection === 'Tablas'}
          onClick={() => setActiveSection('Tablas')}
        />
        <MenuItem
          icon={<LuNetwork size={20} />}
          text='Esquema'
          active={activeSection === 'Esquema'}
          onClick={() => setActiveSection('Esquema')}
        />
        <MenuItem
          icon={<FaCode size={20} />}
          text='Consultas'
          active={activeSection === 'Consultas'}
          onClick={() => setActiveSection('Consultas')}
        />
        <MenuItem
          icon={<FaCog size={20} />}
          text='Configuración'
          active={activeSection === 'Configuración'}
          onClick={() => setActiveSection('Configuración')}
        />
      </div>
      <div className='border-t flex-grow overflow-y-auto p-2'>
        <TableItem nameTable='Alumnos' rows={123} />
      </div>
    </aside>
  )
}

interface MenuItemProps {
  text: string
  icon: React.ReactNode
  active?: boolean
  onClick?: () => void
}

function MenuItem ({ text, icon, active = false, onClick }: MenuItemProps) {
  return (
    <div
      className={`flex gap-4 rounded-md p-2 px-4 hover:cursor-pointer transition-colors duration-200
        ${active ? 'bg-blue-700 text-white' : 'hover:bg-blue-800 text-gray-200'}
      `}
      onClick={onClick}
    >
      <div className='m-auto'>{icon}</div>
      <p className='text-xl font-bold w-4/5 text-left'>{text}</p>
    </div>
  )
}

interface TablesItemsProps {
  nameTable: string
  rows: number
}

function TableItem ({ nameTable, rows }: TablesItemsProps) {
  return (
    <div className='flex gap-4 rounded-md p-2 px-4 hover:cursor-pointer hover:bg-blue-600/40 transition-colors duration-200'>
      <div className='m-auto'>
        <BsTable size={20} />
      </div>
      <div className='flex flex-col w-4/5'>
        <p className='text-xl font-bold text-left'>{nameTable}</p>
        <p className='text-sm text-left'>{rows} registros</p>
      </div>
    </div>
  )
}
