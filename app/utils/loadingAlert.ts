import { useEffect } from "react";
import Swal from "sweetalert2";

export const loadingAlert = (isDataLoading: boolean) => {
    return useEffect(() => {
        let swalInstance: any; // Store the Swal instance

        if (isDataLoading) {
            swalInstance = Swal.fire({
                title: 'กำลังโหลดข้อมูล',
                text: 'กรุณารอจนโหลดเสร็จ',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });
        } else {
            Swal.close();
        }

        return () => {
            Swal.close();
        };
    }, [isDataLoading]);
}