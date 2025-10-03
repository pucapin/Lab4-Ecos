const supabaseCli = require("../services/supabase.service");


// Obtener posts por palabra parcial
const getPostsByTitleDB = async (title) => {
  const { data: posts, error } = await supabaseCli
    .from('posts')
    .select('*')
    .like('title', `%${title}%`)
  if (error) {
    console.error("Error en getPostsbyTitle:", error.message)
    return null
  }
  console.log("Posts:", posts)
  return posts
}


module.exports = {
  getPostsByTitleDB
};