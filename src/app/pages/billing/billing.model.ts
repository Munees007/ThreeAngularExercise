export interface Bill {         
  branch: string;                    
  customerName: string;      
  billDate: Date;          
  totalAmount: number;       
  discount: number;              
  notes?: string;                             
  billItems: BillItem[]; 
}
export interface BillItem {            
  itemName: string;          
  quantity: number;          
  unitPrice: number;         
  totalPrice: number;         
  hsnCode?: string;        
}
