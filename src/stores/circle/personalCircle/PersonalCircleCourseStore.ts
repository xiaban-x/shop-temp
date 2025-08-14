import { makeAutoObservable } from "mobx";

class PersonalCircleCourseStore {
    isPublishCourse = false;
    isChangeCourseBanner = false;
    isChangeCourseImage = false;

    constructor() {
        // 将count属性设为observableWEW
        makeAutoObservable(this);
    }

    changePublishStatus(status: boolean) {
        this.isPublishCourse = status;
    }
    changeCourseImageStatus(status: boolean) {
        this.isChangeCourseImage = status;
    }
    changeBannerStatus(status: boolean) {
        this.isChangeCourseBanner = status;
    }
}
const personalCircleCourseStore = new PersonalCircleCourseStore();
export default personalCircleCourseStore;
