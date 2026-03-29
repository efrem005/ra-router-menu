import { NavLink } from 'react-router'

export default function Menu() {
  return (
    <nav className="menu">
      <NavLink
        to="/ra-router-menu/"
        end
        className={({ isActive }) =>
          isActive ? 'menu__item menu__item-active' : 'menu__item'
        }
      >
        Главная
      </NavLink>
      <NavLink
        to="/ra-router-menu/drift"
        className={({ isActive }) =>
          isActive ? 'menu__item menu__item-active' : 'menu__item'
        }
      >
        Дрифт-такси
      </NavLink>
      <NavLink
        to="/ra-router-menu/timeattack"
        className={({ isActive }) =>
          isActive ? 'menu__item menu__item-active' : 'menu__item'
        }
      >
        Time Attack
      </NavLink>
      <NavLink
        to="/ra-router-menu/forza"
        className={({ isActive }) =>
          isActive ? 'menu__item menu__item-active' : 'menu__item'
        }
      >
        Forza Karting
      </NavLink>
    </nav>
  )
}
