<template>
    <!-- Modal -->
    <div class="modal fade" id="ModalRegister" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header d-block">
                    <button type="button" class="btn-close d-flex justify-content-end" data-bs-dismiss="modal"
                        aria-label="Close" @click="clearForm"></button>
                    <h1 class="modal-title fs-5 text-center" id="exampleModalLabel">Register</h1>
                    <p class="text-center">Enter your Credentials to register</p>
                </div>
                <div class="modal-body">
                    <form action="" @submit.prevent>
                        <div class="mb-3">
                            <label for="" class="form-label">Name</label>
                            <input type="text" class="form-control" placeholder="Enter your name"
                                v-model="useHomeStore.formRegister.name">
                        </div>
                        <div class="mb-3">
                            <label for="" class="form-label">Email</label>
                            <input type="text" class="form-control" placeholder="Enter your email"
                                v-model="useHomeStore.formRegister.email">
                        </div>
                        <div class="">
                            <label for="" class="form-label">Gender</label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1"
                                :value="1" v-model="useHomeStore.formRegister.gender">
                            <label class="form-check-label" for="radioDefault1">Male</label>
                        </div>

                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault2"
                                :value="0" v-model="useHomeStore.formRegister.gender">
                            <label class="form-check-label" for="radioDefault2">Female</label>
                        </div>
                        <div class="mb-3">
                            <label for="" class="form-label">Date of birth</label>
                            <input type="date" class="form-control" v-model="useHomeStore.formRegister.dob">
                        </div>
                        <div class="mb-3">
                            <label for="" class="form-label">Phone</label>
                            <input type="text" class="form-control" placeholder="Enter your phone"
                                v-model="useHomeStore.formRegister.phone">
                        </div>
                        <div class="mb-3">
                            <label for="" class="form-label">Password</label>
                            <input type="password" class="form-control" placeholder="Enter your password"
                                v-model="useHomeStore.formRegister.password">
                        </div>
                        <div class="mb-2">
                            <label for="" class="form-label">Confirm Password</label>
                            <input type="password" class="form-control" placeholder="Enter your confirm password"
                                v-model="useHomeStore.formRegister.cPassword">
                        </div>
                        <!-- <div class="mb-3">
                            <label for="" class="form-label">Photo</label>
                            <input type="password" class="form-control" placeholder="Enter your password" v-model="useHomeStore.formRegister.password">
                        </div> -->
                    </form>
                </div>
                <div class="d-flex justify-content-center align-items-center mb-3">
                    <button type="submit" class="btn btn-primary w-75" @click="onSubmit">Register</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { homeStore } from '@/stores/homeStore';
import axios from 'axios';
import { Modal } from 'bootstrap';
import { onMounted } from 'vue';
const useHomeStore = homeStore();
onMounted(() => {
    useHomeStore.modalRegister = Modal.getOrCreateInstance(document.getElementById('ModalRegister'))
    document.getElementById('ModalRegister').addEventListener('hidden.bs.modal', () => {
        clearForm()
    })
})
const onSubmit = async () => {
    let formRegister = new FormData()
    formRegister.append('name', useHomeStore.formRegister.name);
    formRegister.append('email', useHomeStore.formRegister.email);
    formRegister.append('gender', useHomeStore.formRegister.gender);
    formRegister.append('dob', useHomeStore.formRegister.dob);
    formRegister.append('phone', useHomeStore.formRegister.phone);
    formRegister.append('password', useHomeStore.formRegister.password);
    formRegister.append('password_confirmation', useHomeStore.formRegister.cPassword);
    console.log(formRegister);
    try {
        const res = await axios.post('https://auth-api-laravel-11.vercel.app/public/api/auth/register', formRegister)
        if (res.data.result) {
            useHomeStore.onLoadData()
            useHomeStore.modalRegister.hide()
            clearForm()
        }
    } catch (error) {
        console.log(error.message);
    }
    
}
const clearForm = () => {
    useHomeStore.formRegister = {
        name: '',
        email: '',
        gender: 1,
        dob: '',
        phone: '',
        password: '',
        cPassword: ''
    };
}
</script>