import { makeAutoObservable } from "mobx";
import {AddCircleRequest, AddCircleResClass} from "@/app/api/circle/circle";

class CircleStore {
    addCircleReqData:AddCircleRequest = {};
    circleNoPublish: AddCircleResClass = {};
    constructor() {
        makeAutoObservable(this);
    }
    setCircleNoPublish = (circleNoPublish:AddCircleResClass) => {
        this.circleNoPublish = circleNoPublish;
    }
    setAddCircleReqData = (addCircleReqData:AddCircleRequest) => {
        this.addCircleReqData = addCircleReqData;
    }
}
const circleStore = new CircleStore()
export default circleStore
