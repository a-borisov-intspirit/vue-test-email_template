<template>
  <div style="display: flex">
    <p>Вставить токен:</p>
    <button @click="onTockenAdd('name')">имя</button>
    <button @click="onTockenAdd('email')">e-mail</button>
    <button @click="onTockenAdd('phone')">телефон</button>
    <button @click="onTockenAdd('site')">сайт</button>
  </div>
  <p
    contenteditable="true"
    @input="update"
    @focus="focus"
    @blur="blur"
    v-html="valueText"
    style="
      border: 1px solid gray;
      min-height: 200px;
      padding: 5px;
      text-align: left;
      width: 400px;
    "
  />
</template>

<script>
export default {
  name: "ContentEditable",
  props: {
    value: {
      type: String,
      default: "",
    },
    user: {
      type: Object,
    },
    template: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      focusIn: false,
      valueText: "",
      bufferText: "",
    };
  },
  computed: {
    localValue: {
      get: function () {
        return this.value;
      },
      set: function (newValue) {
        this.$emit("update:value", newValue);
      },
    },
  },
  watch: {
    localValue(newVal) {
      if (!this.focusIn) {
        this.valueText = newVal;
      }
    },
  },
  created() {
    this.valueText = this.value;
  },
  methods: {
    update(e) {
      this.localValue = e.target.innerHTML;
      this.bufferText = e.target.innerHTML;
      this.$emit("change-template", e.target.innerText);
    },
    focus() {
      this.focusIn = true;
    },
    blur() {
      this.focusIn = false;
    },
    onTockenAdd(token) {
      const newToken = `<span style="border: 1px dashed green; width: fit-content; padding: 0 2px;" contenteditable="false">${this.user[token]}</span>&nbsp;`;
      this.valueText = `${this.bufferText}${newToken}`;
      this.$emit("change-template", `${this.template}[[${token}]]`);
    },
  },
};
</script>
