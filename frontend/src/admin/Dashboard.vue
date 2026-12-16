<template>
    <div class="admin-container">
        <div class="d-flex justify-content-between">
            <div><p class="eyebrow">Quang's Tacos · Kitchen</p><h1>Order dashboard</h1><p class="lede">Live bills from the counter, newest first. Advance each order as it moves through the kitchen.</p></div>
            <button class="btn" @click="handleLogout()">Logout</button>
        </div>

        <div class="table-responsive">
            <!-- PROJECT TABLE -->
            <table class="table colored-header datatable project-list">
                <thead>
                    <tr>
                        <th>Bill Id</th>
                        <th>User Id</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>When</th>
                        <th>Paid</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="!filterBills.length">
                        <td colspan="9" class="empty-state">
                            <strong>No orders yet</strong>
                            <span>New bills will appear here automatically as customers check out.</span>
                        </td>
                    </tr>
                    <tr v-for="(b) in filterBills.slice().reverse()" :key="b.bill_id">
                        <td>{{ b.bill_id }}</td>
                        <td>{{ b.user_id }}</td>
                        <td>{{ b.bill_phone }}</td>
                        <td>{{ b.bill_address }}</td>
                        <td>{{ b.bill_when }}</td>
                        <td>{{ b.bill_paid }}</td>
                        <td>${{ b.bill_total }}</td>
                        <td>{{ avaiableStatus[b.bill_status] }}</td>
                        <td>
                            <button v-if="b.bill_status < 5" class="action-btn" @click="nextStatusBtn(b.bill_id)">
                                {{ avaiableStatus[b.bill_status + 1] }}
                            </button>

                            <button v-if="b.bill_status == 1" class="cancel-btn" @click="cancelBtn(b.bill_id)">
                                Cancel
                            </button>

                            <button v-else-if="b.bill_status == 5 && b.bill_paid == 'false'" class="paid-btn"
                                @click="paidBtn(b.bill_id)">
                                Paid
                            </button>

                            <button v-else-if="b.bill_status == 5 && b.bill_paid == 'true'" class="action-btn"
                                @click="nextStatusBtn(b.bill_id)">
                                {{ avaiableStatus[b.bill_status + 1] }}
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>


<script>
import axios from "axios";
import { mapState, mapMutations } from "vuex";
export default {
    name: 'Dashboard',

    data() {
        return {
            avaiableStatus: ["cancel", "confirmed", "preparing", "checking", "delivering", "delivered", "completed"],
            allBills: [],
            showOrderDetails: false,
            sendId: undefined,
            interval: "",
        }
    },

    created() {
        this.getAllBills();
        if (!this.admin) {
            this.$router.push("/");
        }
    },

    mounted: function () {
        this.autoUpdate();
    },

    beforeUnmount() {
        clearInterval(this.interval)
    },

    computed: {
        ...mapState(["allFoods", "admin"]),

        filterBills: function () {
            return this.allBills.filter((b) => b.bill_status < 6 && b.bill_status > 0);
        },
    },

    methods: {
        ...mapMutations(["setAdmin"]),

        async getAllBills() {
            try { this.allBills = (await axios.get('/billstatus')).data; } catch (e) { this.allBills = []; }
        },

        sendBillId: function (id) {
            this.sendId = id
            this.showOrderDetails = !this.showOrderDetails;
        },

        closeView: function () {
            this.showOrderDetails = !this.showOrderDetails;
        },

        handleLogout: function () {
            this.setAdmin("");
        },

        async nextStatusBtn(id) {
            await axios.put('/billstatus/' + id);
            this.getAllBills();
        },

        async paidBtn(id) {
            await axios.put('/billstatus/paid/' + id);
            this.getAllBills();
        },

        async cancelBtn(id) {
            await axios.put('/billstatus/cancel/' + id);
            this.getAllBills();
        },

        autoUpdate: function () {
            this.interval = setInterval(function () {
                this.getAllBills();
            }.bind(this), 1000);
        }

    },
}
</script>

<style scoped>
.admin-container {
    background: #fff7ec;
    min-height: 100vh;
    padding: 3rem 6%;
    font-size: 16px;
}
.eyebrow { text-transform: uppercase; letter-spacing: .18em; font-size: 12px; font-weight: 700; color: #e4572e; margin: 0 0 .4rem; }
h1 { font-size: 44px; letter-spacing: -.02em; margin: 0 0 .4rem; }
.lede { color: #7a5c4d; margin: 0; max-width: 34rem; }
.btn { background: #2b1a12; color: #fff7ec; border: 0; border-radius: 999px; padding: .65rem 1.4rem; font-weight: 600; cursor: pointer; }
.btn:hover { background: #e4572e; }
.table-responsive { background: #fff; border: 1px solid #f0ddc8; border-radius: 18px; padding: 1.2rem 1.4rem; box-shadow: 0 18px 40px rgba(90,45,10,.08); overflow-x: auto; }
.project-list thead th { text-transform: uppercase; letter-spacing: .08em; font-size: 12px; color: #a07a63; border-bottom: 2px solid #f6e3cd; padding: 10px 8px; text-align: left; }
.empty-state { text-align: center; padding: 3.2rem 1rem !important; color: #7a5c4d; }
.empty-state strong { display: block; font-size: 20px; color: #2b1a12; margin-bottom: .35rem; }
.action-btn, .cancel-btn, .paid-btn { border: 0; border-radius: 999px; cursor: pointer; font-weight: 600; }

.project-list>tbody>tr>td {
    padding: 12px 8px;
}

.project-list>tbody>tr>td .avatar {
    width: 22px;
    border: 1px solid #CCC;
}

.table-responsive {
    margin-top: 8vh;
}

.action-btn,
.cancel-btn,
.paid-btn {
    width: 100px;
    height: 25px;
    color: white;
    text-transform: capitalize;
}

.action-btn {
    background-color: #0da9ef;
    margin-right: 10px;
}

.cancel-btn,
.paid-btn {
    background-color: red;
}

.action-btn:hover {
    background-color: #27ae60;
}
</style>