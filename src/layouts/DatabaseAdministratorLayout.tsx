import Menu from '../components/Menu/Menu'
import TableDashBoard from '../components/Secciones/Tablas'

export default function DatabaseAdministratorLayout () {
  return (
    <div className='grid grid-cols-[15%_85%] h-screen w-screen'>
      <div>
        <Menu />
      </div>
      <div>
        <TableDashBoard />
      </div>
    </div>
  )
}
