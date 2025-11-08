import axios from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";
export const homeStore = defineStore('view/homeStore', {

    state: () => ({
        data: [],
        userData: [],
        frm: {
            role: ''
        },
        modalAdd: null,
        modalRegister: null,
        formRegister: {
            name: '',
            email: '',
            gender: 1,
            dob: '',
            phone: '',
            password: '',
            cPassword: ''
        },
        validate: null,
        isLoading: ref(false)
    }),
    actions: {
        async onLoadData() {
            this.isLoading = true
            try {
                const res = await axios.get('https://auth-api-laravel-11.vercel.app/public/api/user', {
                    headers: {
                        Accept: 'application/json'
                    }
                })
                if (res.data.result) {
                    this.userData = res.data.data
                }
            } catch (error) {
                console.log(error.message)

            }
            finally {
                this.isLoading = false
            }
        },
    },
})