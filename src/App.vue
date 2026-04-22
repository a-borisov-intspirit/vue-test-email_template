<template>
  <div style="display: flex; gap: 12px">
    <div class="sidebar">
      <button @click="onUserDownload">Загрузить случайного пользователя</button>
      <p>Имя пользователя</p>
      <p style="border: 1px solid black">{{ user.name }}</p>
      <p>Адрес e-mail</p>
      <p style="border: 1px solid black">{{ user.email }}</p>
      <p>контактный телефон</p>
      <p style="border: 1px solid black">{{ user.phone }}</p>
      <p>Основной веб-сайт</p>
      <p style="border: 1px solid black">{{ user.site }}</p>
    </div>
    <div class="main">
      <content-editable
        v-on:delete-row="deleteThisRow(index)"
        :template="template"
        @change-template="onTemplateUpdate"
        :user="user"
      />
      <div style="display: flex; gap: 12px">
        <button @click="onAddToLocalStorage">Добавить в LocalStorage</button>
        <button @click="onGetFromLocalStorage">
          Загрузить из LocalStorage
        </button>
      </div>
      <div
        style="
          border: 1px solid gray;
          min-height: 200px;
          padding: 5px;
          text-align: left;
          width: 400px;
        "
      >
        {{ template }}
      </div>
    </div>
  </div>
</template>

<script>
import { getRandomUser } from "./utils.js";
import ContentEditable from "./components/contentEditable.vue";

const paramsArray = ["name", "email", "phone", "site"];
export default {
  name: "App",
  data() {
    return {
      user: getRandomUser(),
      template: "",
    };
  },
  methods: {
    onUserDownload() {
      this.user = getRandomUser();
    },
    onTemplateUpdate(newTemplate) {
      this.template = newTemplate;
    },
    onTockenAdd(token) {
      const newToken = `<p style="border: 1px solid black">{{${this.user[token]}}}</p>`;
      this.template += newToken;
    },
    onAddToLocalStorage() {
      localStorage.setItem("template", this.template);
    },
    onGetFromLocalStorage() {
      this.template = localStorage.getItem("template");
    },
  },
  created() {},
  watch: {
    template(newVal) {
      let localVal = newVal;
      paramsArray.forEach((param) => {
        localVal = localVal.replaceAll(this.user[param], `[[${param}]]`);
      });
      this.template = localVal;
    },
  },
  components: {
    ContentEditable,
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
