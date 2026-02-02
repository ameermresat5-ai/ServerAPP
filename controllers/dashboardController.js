class DashboardController {
  async show(req, res) {
    const user = req.session.user;

    // Home פשוט (אחרי התחברות)
    res.render("home", { user });
  }
}

module.exports = new DashboardController();
