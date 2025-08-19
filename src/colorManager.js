export function changeColor() {
  if (localStorage.theme == 'light') {
    document.documentElement.setAttribute('data-theme', 'dark')
    localStorage.theme = 'dark'
  } else {
    document.documentElement.setAttribute('data-theme', 'light')
    localStorage.theme = 'light'
  }
}

export function setColor() {
  if (localStorage.theme == 'light') {
    document.documentElement.setAttribute('data-theme', 'light')
    localStorage.theme = 'light'
  } else {
    document.documentElement.setAttribute('data-theme', 'dark')
    localStorage.theme = 'dark'
  }
}
