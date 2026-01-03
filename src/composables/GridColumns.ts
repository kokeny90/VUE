import { reactive } from "vue";
import { Quantity } from "../components/Quantity";

export const grititems  = reactive({
    in: null,
    make: "",
    models: "",
    price: new Quantity(5)
})