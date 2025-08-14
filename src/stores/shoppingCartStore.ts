import { makeAutoObservable } from "mobx";


class ShoppingCartStore {
    isOpenCart:boolean = false
    constructor() {
        makeAutoObservable(this, undefined, {
            autoBind: true,
        });
    }
    setIsOpenCart(isOpenCart: boolean) {
        this.isOpenCart = isOpenCart
    }
}
const shoppingCartStore = new ShoppingCartStore()
export default shoppingCartStore
