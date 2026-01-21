<script setup>

  import {auth}from '@/firebase/config';
  import {signInWithEmailAndPassword} from 'firebase/auth';

  import {ref} from 'vue';
  import{useRouter} from 'vue-router';


  const email =ref(null);
  const password =ref(null);
  const  router = useRouter();
  const errmassage=ref("");

  const login = async () => {
    errmassage.value = "";

    if (email.value == null || email.value === "") {
      errmassage.value = "Please enter a valid email";
      return;
    }

    if (password.value == null || password.value === "") {
      errmassage.value = "Please enter a valid password";
      return;
    }

    if (password.value.length < 6) {
      errmassage.value = "Password should be at least 6 characters";
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.value, password.value);
      router.push('/home');
    } catch (error) {
      errmassage.value = error.message || "Login failed. Please try again.";
    }
  }

</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-sm bg-white shadow-md rounded-lg px-6 py-8">
      <h1 class="text-2xl font-semibold text-center text-gray-800 mb-6">
        Login
      </h1>

      <form @submit.prevent="login" class="space-y-4">
        <div v-if="errmassage" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
          {{ errmassage }}
        </div>
        <div>
          <label
            for="email"
            class="block text-sm font-medium text-gray-700 mb-1"

            >
            Email
          </label>
          <input v-model="email"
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
          <input v-model="password"
            id="password"
            type="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          class="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          Sign in
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
