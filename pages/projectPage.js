class ProjectPage {
    constructor(page) {
        this.page = page;
        this.pimMenu = page.locator('span:has-text("PIM")');
        this.addButton = page.locator('button:has-text("Add")');
        this.firstName = page.locator('input[name="firstName"]');
        this.lastName = page.locator('input[name="lastName"]');
        this.saveButton = page.locator('button[type="submit"]');
        this.toastMessage = page.locator('.oxd-toast');
    }

    async navigateToProjectModule() {
        await this.pimMenu.click();
    }

    async createProject() {
        const uniqueName = `AutoProject_${Date.now()}`;

        await this.addButton.click();
        await this.firstName.fill(uniqueName);
        await this.lastName.fill("Test");
        await this.saveButton.click();

        return uniqueName;
    }

    async isProjectCreated() {
        await this.toastMessage.waitFor();
        return await this.toastMessage.isVisible();
    }

    async isProjectVisible(name) {
        const projectLocator = this.page.locator(`text=${name}`);
        await projectLocator.waitFor();
        return await projectLocator.isVisible();
    }
}

module.exports = ProjectPage;