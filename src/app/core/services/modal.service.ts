import { Injectable } from "@angular/core";
import { modalData, showModel } from "../../../state/modal.state";
import { CustomModalType } from "../../../shared/components/custom-modal/custom-modal.model";

@Injectable({
    providedIn:'root'
})
export class ModalService
{
    SetShowModal(flag:boolean,data:CustomModalType)
    {
        showModel.set(flag)
        modalData.set(data)
    }
    closeModal()
    {
        showModel.set(false)
    }
    get GetShowModal()
    {
        return showModel()
    }
    get data()
    {
        return modalData()
    }
}