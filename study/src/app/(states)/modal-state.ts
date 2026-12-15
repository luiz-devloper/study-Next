
import { create } from "zustand";
import {TaskModel} from "../(http)/task";


type ModalStore = {
    isOpen: boolean;
    task: TaskModel | null;
    open: (task: TaskModel) => void;
    close: () => void;
};


export const useModalStore = create<ModalStore>((set) => ({
    isOpen: false,
    task:null,
    open:(task:TaskModel|null)=>{
        set({isOpen:true,task:task})
    },
    close:()=>{
        set({isOpen:false,task:null})
    }       
}))