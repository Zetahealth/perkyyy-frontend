import { error } from "highcharts";
import api from "../utils/api";


 const merchantTiresService = {
  
  // 📥 Get Loyalty Transactions
    getLoyaltyTransactions : async ()=>{
        try{
            const res = await api.get("/api/v1/loyalty_transactions");
           return res;
        } catch(error){
            throw new Error(
                error?.response?.data?.message ||
                "Faild to Load loyality Transactions"
            );
        }
    },
    // ➕ Create Loyalty Transaction
    createLoyaltyTransaction : async (payload) =>{
        try{
            const res = await api.post(
                "/api/v1/lotalty_transactions",
                payload
            );
            return res;

        } catch (error) {
            throw new Error(
                error?.response?.data?.message ||
                "Failed to create loyalty transaction"
            );
        }
    },
}
export default merchantTiresService;