<template>
    <header>
        <div class="container p-0 mt-1">
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid align-items-baseline">
                    <h3 class="text-primary m-0 px-0 me-5">Fetch-API</h3>
                    <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas"
                        data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample"
                        aria-labelledby="offcanvasExampleLabel">
                        <div class="offcanvas-header">
                            <h5 class="offcanvas-title" id="offcanvasExampleLabel">Fetch-API</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="offcanvas"
                                aria-label="Close"></button>
                        </div>
                        <div class="offcanvas-body fs-5 align-items-baseline">
                            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                <li class="nav-item">
                                    <a class="nav-link active" aria-current="page" href="#">Home</a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" href="#">Link</a>
                                </li>
                            </ul>
                            <div class="dropdown me-2">
                                <button class="btn btn-secondary dropdown-toggle" type="button"
                                    data-bs-toggle="dropdown">
                                    Language
                                </button>
                                <ul class="dropdown-menu">
                                    <li><a class="dropdown-item">English</a></li>
                                    <li><a class="dropdown-item">Khmer</a></li>
                                </ul>
                            </div>
                            <div class="d-flex justify-content-center align-items-center">
                                <button class="btn btn-outline-dark me-1" @click="showModalAdd">Add</button>
                                <button class="btn btn-dark" @click="showModalRegister">Register</button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
        <ModalAdd />
        <ModalRegister/>
    </header>
</template>
<script setup>
import { homeStore } from '@/stores/homeStore';
import ModalAdd from '../views/ModalAdd.vue';
import ModalRegister from '../views/ModalRegister.vue';
const useHomeStore = homeStore()
const showModalAdd = () => {
    useHomeStore.modalAdd.show()
}
const showModalRegister = () => {
    useHomeStore.modalRegister.show()
    
}

</script>