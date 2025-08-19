<script setup>
import { changeColor } from '../colorManager.js'
import { chooseLanguage } from '@/LanguageManager.js'
</script>

<template>
  <nav>
    <span>{{ lang.logo }}</span>
    <ul>
      <li>
        <RouterLink to="/">{{ lang.home }}</RouterLink>
      </li>
      <li>
        <RouterLink to="/about">{{ lang.about }}</RouterLink>
      </li>
      <li>
        <RouterLink to="/about_us">{{ lang.aboutUs }}</RouterLink>
      </li>
      <li>
        <select
          id="dropDownMenu"
          class="dropDownMenu"
          v-model="selectedLanguage"
          @change="chooseLanguage(selectedLanguage)"
        >
          <option value="en">English</option>
          <option value="ar">Arabic</option>
        </select>
      </li>
      <li>
        <button
          id="changeColorButton"
          class="switch"
          @click="switchColor"
          :class="{ clicked: isClicked }"
        ></button>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      selectedLanguage: localStorage.langID, // Default language
      isClicked: false,
    }
  },
  methods: {
    switchColor() {
      this.isClicked = !this.isClicked
      changeColor()
    },
  },
}
</script>
<style>
nav {
  width: 100%;
  height: 10%;
  box-sizing: border-box;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 25px;
  background-color: var(--element-background-color);
  box-shadow: 0 2px 5px 0 var(--box-shadow-color);
  position: fixed;
}

nav ul {
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 30%;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

.dropDownMenu {
  background: var(--main-background-color);
  border: 1px solid var(--main-font-color);
  padding: 5px;
  border-radius: 5px;
  color: var(--main-font-color);
  width: 100px;
  text-align: center;
  font-size: 14px;
}

.switch {
  background-color: gray;
  width: 35px;
  height: 18px;
  border-radius: 8px;
  position: relative;
  border-width: 0;
}

.switch::before {
  content: '';
  background-color: rgb(76, 74, 74);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  left: 0;
  top: 0;
  position: absolute;
}

.switch.clicked {
  background-color: rgb(63, 103, 103);
}

.switch.clicked::before {
  left: calc(100% - 18px);
  background-color: aqua;
}

.switch:hover {
  background-color: gray;
}

@media (min-width: 1024px) {
  nav {
    text-align: left;
    font-size: 1rem;
  }
}
</style>
