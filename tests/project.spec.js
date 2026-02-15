const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const ProjectPage = require('../pages/projectPage');

test('Create a new project successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const projectPage = new ProjectPage(page);

    await loginPage.navigate('https://maxlence-project-management-tool.com/'); 
    await loginPage.login('Admin', 'admin123');

    expect(await loginPage.isLoginSuccessful()).toBeTruthy();

    await projectPage.navigateToProjectModule();
    const projectName = await projectPage.createProject();

    expect(await projectPage.isProjectCreated()).toBeTruthy();
    expect(await projectPage.isProjectVisible(projectName)).toBeTruthy();
});