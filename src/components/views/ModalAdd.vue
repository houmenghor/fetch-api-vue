
    <template>
        <!-- Modal -->
        <div class="modal fade" id="addModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5" id="exampleModalLabel">Add User</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <form action="" @submit.prevent>
                            <div class="mb-3">
                                <label for="name" class="form-label">Role</label>
                                <input type="text" class="form-control" id="name" placeholder="Enter name" v-model="useHomeStore.frm.role">
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" @click="onSubmit">Add</button>

                    </div>
                </div>
            </div>
        </div>
    </template>
<script setup> 
    import { homeStore } from '@/stores/homeStore'
    import { onMounted } from 'vue'
    import { Modal } from 'bootstrap'
    onMounted(() => {
        useHomeStore.modalAdd = Modal.getOrCreateInstance(document.getElementById('addModal'))

    })

import axios from 'axios'
    const useHomeStore = homeStore()
    const onSubmit = () => {
        let frm = new FormData()
        frm.append('name', useHomeStore.frm.role)
        axios.post('https://auth-api-laravel-11.vercel.app/public/api/role', frm)
        .then(res => {
            console.log(res.data);
            useHomeStore.onLoadData()

            useHomeStore.modalAdd.hide()
        })

    }
</script>