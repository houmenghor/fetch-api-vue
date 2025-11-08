<template>
    <!-- Placeholder rows when loading -->
    <tr class="placeholder-glow" v-for="n in 8">
        <td><span class="placeholder col-2"></span></td>
        <td><span class="placeholder col-6"></span></td>
        <td><span class="placeholder col-7"></span></td>
        <td><span class="placeholder col-4"></span></td>
        <td><span class="placeholder col-5"></span></td>
        <td><span class="placeholder col-6"></span></td>
        <td><span class="placeholder col-5"></span></td>
        <td>
            <div class="placeholder bg-secondary rounded-circle" style="width:30px;height:30px;"></div>
        </td>
        <td>
            <!-- Action buttons: Edit/Delete (You can replace these with real actions later) -->
            <button class="btn btn-info btn-sm me-1 disabled placeholder col-4" aria-disabled="true"></button>
            <button class="btn btn-danger btn-sm disabled placeholder col-5" aria-disabled="true"></button>
        </td>
    </tr>
</template>