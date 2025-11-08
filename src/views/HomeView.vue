<template>
  <main>
    <div class="container">
      <div class="row">
        <!-- <div v-for="role in useHomeStore.data" class="col-3 mt-3">
          <div class="card" style="width: 18rem;">
            <img src="" class="card-img-top object-fit-cover" alt="..." height="200">
            <div class="card-body">
              <h6 class="card-title">ID: {{ role.id }}</h6>
              <h6 class="card-title">Name: {{ role.name }}</h6>
              <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s
                content.</p>
              <a href="#" class="btn btn-primary">Go somewhere</a>
            </div>
          </div>
        </div> -->
        <table class="table table-striped">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Gender</th>
              <th scope="col">Role</th>
              <th scope="col">Date of Birth</th>
              <th scope="col">Phone</th>
              <th scope="col">Photo</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody v-if="useHomeStore.isLoading">
            <Placeholder/>
          </tbody>
          <tbody>
            
            <!-- Loop through the user data -->
            <tr v-for="(user, index) in useHomeStore.userData" v-if="!useHomeStore.isLoading">
              <th scope="row">{{ user.id }}</th>
              <td>{{ user.userProfile.name }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.userProfile.gender === 1 ? 'Male' : 'Female' }}</td>
              <td>{{ user.role.name }}</td>
              <td>{{ user.userProfile.dob }}</td>
              <td>{{ user.userProfile.phone }}</td>
              <td><img :src="user.userProfile.photo" alt="" width="30" height="30"></td>
              <td>
                <!-- Action buttons: Edit/Delete (You can replace these with real actions later) -->
                <button class="btn btn-info btn-sm me-1">Edit</button>
                <button class="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</template>
<script setup>
import axios from 'axios';
import { homeStore } from '@/stores/homeStore';
import { onMounted } from 'vue';
import Placeholder from '@/components/views/Placeholder.vue';
const useHomeStore = homeStore()
onMounted(() => {
  // useHomeStore.onLoadData()
  useHomeStore.onLoadData()
})



</script>
