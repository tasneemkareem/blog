<script setup>
import { createUserWithEmailAndPassword } from 'firebase/auth';
import {auth}from '@/firebase/config'
import {ref} from 'vue';
import {useRouter} from 'vue-router';


const router = useRouter();
  const email = ref("null");
  const password = ref("null");
  const confirm_password = ref("null");
  const errmassage=ref("");

  const register =async () =>{

    if(email.value==null){
      errmassage.value = "please enter valid Email"
      return;

    }

    if(password.value==null){
      errmassage.value = "please enter valid password"
      return;

    }

    if(password.value.length <= 6){
      errmassage.value = "password should be t least 6 characters"
      return;

    }

    if(password.value != confirm_password.value){
      errmassage.value = "password must be equal confirm password "
      return;

    }


await createUserWithEmailAndPassword(auth,email.value,password.value)
router.push('/home');
  }
</script>


<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-sm bg-white shadow-md rounded-lg px-6 py-8">
      <h1 class="text-2xl font-semibold text-center text-gray-800 mb-6">
        Register
      </h1>

      <form @submit.prevent="register" class="space-y-4">
        <div>
          <label
            for="name"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            for="email"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input  v-model="email"
            id="email"
            type="email"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            for="password"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <input  v-model="password"
            id="password"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="••••••••"
          />
        </div>

        <div>
          <label
            for="confirm_password"
            class="block text-sm font-medium text-gray-700 mb-1"
          >
            Confirm Password
          </label>
          <input
            v-model="confirm_password"
            id="confirm_password"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="••••••••"
          />
        </div>

        <div class ="text-red-500">
          {{ errmassage }}
</div>

        <button
          type="submit"
          class="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1"
        >
          Create account
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
