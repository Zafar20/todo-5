import React, { useState } from 'react'
import searchIcon from '/public/images/search.svg'
import backIcon from '/public/images/back.svg'
import closeIcon from '/public/images/close.svg'
import { useTranslation } from "react-i18next"

const Navbar = ({ setSearchValue, searchValue }) => {

  const [navToggle, setNavToggle] = useState(true)
  const { t, i18n } = useTranslation()

  const reset = () => {
    setSearchValue('')
    setNavToggle(true)
  }
  
  const changeLang = () => {
    let lang = i18n.language == 'ru' ? 'en' : 'ru'
    i18n.changeLanguage(lang)
  }

  return (
    <>
      <nav className="nav">
        {navToggle ?
          <>
            <button className="nav__lang" onClick={() => changeLang()}>
              {i18n.language == 'ru' ? 'RU' : 'EN'}
            </button>
            <h1 className="nav__title">
              {t('title')}
            </h1>
            <button className="nav__search" onClick={() => setNavToggle(false)}>
              <img src={searchIcon} alt="" />
            </button>
          </>
          : 
          <>
            <button className="nav__back" onClick={() => reset()}>
              <img src={backIcon} alt="" />
            </button>
            <input 
              type="text" 
              className="nav__input" 
              placeholder="Поиск..."
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
            />
            <button className="nav__close" onClick={() => setSearchValue('')}>
              <img src={closeIcon} alt="" />
            </button>
          </>
          }
      </nav>
    </>
  )
}

export default Navbar