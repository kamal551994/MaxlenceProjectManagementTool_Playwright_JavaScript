class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.dashboardHeader = page.locator('h6:has-text("Dashboard")');
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async isLoginSuccessful() {
        await this.dashboardHeader.waitFor();
        return await this.dashboardHeader.isVisible();
    }
}

module.exports = LoginPage;