<script setup>
import { ref } from 'vue';
import XOGame from './views/XOGame.vue';

const connection = ref(false);

const username = ref("");
const score = ref(0);

function generateRandomUsername() {
  const adjectives = ['Quick', 'Lazy', 'Happy', 'Sad', 'Angry'];
  const nouns = ['Fox', 'Dog', 'Cat', 'Mouse', 'Bird'];
  const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${randomAdjective}${randomNoun}${Math.floor(Math.random() * 1000)}`;
}

function setRandomUsername() {
  const randomName = generateRandomUsername();
  username.value = randomName;
}

function submitUsername() {
  if (username.value.trim() !== '') {
    connection.value = true;
  } else {
    alert('Please enter a valid username.');
  }
}

</script>

<template>
  <div class="
      main-container bg-gray-900 text-white h-screen p-8 overflow-hidden
      grid grid-rows-[2fr_1fr] grid-cols-2 gap-y-4
      xl:grid-rows-none xl:grid-cols-[0.5fr_1fr] xl:gap-8 
      justify-items-center items-center
    ">


    <div class="row-start-1 row-end-1 col-span-2 col-start-1 xl:col-span-1 xl:col-start-2">
      <XOGame />
    </div>

    <!-- right side -->
    <div class="w-full h-full bg-gray-800 rounded-3xl shadow-xl row-start-2" :class="[!connection ? 'p-2' : 'p-8']">
      <div>
        <h3 class="text-2xl">player 1:</h3>
        <p>username: {{ username }}</p>
        <p>score: {{ score }}</p>
      </div>
    </div>


    <!-- left side -->
    <div
      class="w-full h-full bg-gray-800 rounded-3xl shadow-xl p-8 border-3 border-solid border-purple-500 row-start-2 col-start-2">
      <h3 class="text-2xl mb-4">player 2:</h3>
      <p class="mb-2">invite your friends to play with you!</p>

      <!-- <div class="w-full mb-4 rounded-lg border-1 border-solid border-gray-400 flex justify-between gap-0">
        <input type="text" name="" id="" class="border-none px-2 outline-none text-lg" value="https://websockets.game" readonly></input>
        <button type="button" class="bg-gray-400 p-3 rounded-r-lg outline-0">Copy</button>
      </div> -->
    </div>

    <div v-if="!connection" class="absolute w-full h-full flex justify-center items-center shadow-xl p-8 bg-black/50">
      <div class="w-[90%] bg-gray-900 flex justify-center items-center rounded-3xl border-1 border-white">
        <form action="get" class="w-full bg-gray-900 p-4 rounded-3xl" @submit.prevent="submitUsername">

          <input class="mb-2 p-2 outline-none text-lg border-2 border-gray-400 rounded-lg" type="text" name="" id=""
            placeholder="Enter Your Username" v-model="username" />

          <button type="button" class="w-full p-2 bg-gray-400 mb-2 cursor-pointer rounded-lg outline-none" @click="setRandomUsername">Random</button>

          <button type="submit" class="w-full p-2 bg-gray-900 rounded-lg border-1 border-solid border-gray-400 outline-none">Submit</button>
        </form>
      </div>
    </div>

  </div>
</template>