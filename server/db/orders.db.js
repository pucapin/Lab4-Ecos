const supabaseCli = require("../services/supabase.service");


// Obtener productos en orden de creación descendiente :3
const getDescendingOrdersDB = async () => {
  const { data: orders, error } = await supabaseCli
    .from('orders')
    .select('created_at, user_id, total')
    .order('created_at', { ascending: false })
  if (error) {
    console.error("Error en getDescendingOrders:", error.message)
    return null
  }
  console.log("Orders:", orders)
  return orders
}

//  .like('name', '%Lu%')

module.exports = {
  getDescendingOrdersDB
};