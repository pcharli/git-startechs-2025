import { myApp } from './main.js'
import languages from './languages.json'

export function changeLanguage() {
  if (localStorage.langID == 'en') {
    localStorage.langID = 'ar'
  } else {
    localStorage.langID = 'en'
  }
  console.log('test')
  location.reload()
}

export function chooseLanguage(langID) {
  localStorage.langID = langID
  location.reload()
}

export function setLanguage() {
  if (!(typeof localStorage.langID == typeof '')) {
    localStorage.langID = 'en'
  }
  myApp.config.globalProperties.lang = languages[localStorage.langID]
}
