export default {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   */
  async getAll(req, res) {
    const { data, error } = await supabase.from("meja").select("*");

    if (error) {
      return res.status(500).json({
        status: false,
        pesan: "Gagal Mendapatkan data",
        error: error.message,
      });
    }

    return res.status(200).json({
      status: true,
      pesan: "Berhasil",
      data,
    });
  },
};
