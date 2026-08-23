import { signal } from "@angular/core";
import { CustomModalType } from "../shared/components/custom-modal/custom-modal.model";

export const showModel = signal<boolean>(false)
export const modalData = signal<CustomModalType>({
    title:"",
    content:""
})