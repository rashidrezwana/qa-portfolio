// Page object for the TodoMVC demo app.
// Tests talk to this class, not to selectors, so a UI change is fixed in one place.
const { expect } = require('@playwright/test');

class TodoPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.newTodo = page.getByPlaceholder('What needs to be done?');
    this.items = page.getByTestId('todo-item');
    this.titles = page.getByTestId('todo-title');
    this.counter = page.getByTestId('todo-count');
    this.toggleAll = page.getByLabel('Mark all as complete');
    this.clearCompleted = page.getByRole('button', { name: 'Clear completed' });
  }

  async open() {
    await this.page.goto('/todomvc/');
    await expect(this.newTodo).toBeVisible();
  }

  async add(...texts) {
    for (const text of texts) {
      await this.newTodo.fill(text);
      await this.newTodo.press('Enter');
    }
  }

  item(text) {
    return this.items.filter({ hasText: text });
  }

  async complete(text) {
    await this.item(text).getByRole('checkbox').check();
  }

  async edit(oldText, newText) {
    await this.item(oldText).dblclick();
    const editor = this.item(oldText).getByRole('textbox', { name: 'Edit' });
    await editor.fill(newText);
    await editor.press('Enter');
  }

  async remove(text) {
    const row = this.item(text);
    await row.hover();
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async filter(name) {
    await this.page.getByRole('link', { name }).click();
  }

  async expectTitles(titles) {
    await expect(this.titles).toHaveText(titles);
  }
}

module.exports = { TodoPage };
