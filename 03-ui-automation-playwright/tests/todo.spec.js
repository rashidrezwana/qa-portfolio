// @ts-check
const { test, expect } = require('@playwright/test');
const { TodoPage } = require('../pages/TodoPage');

/** @type {TodoPage} */
let todo;

test.beforeEach(async ({ page }) => {
  todo = new TodoPage(page);
  await todo.open();
});

test.describe('Add items', () => {
  test('TC-UI-001 Verify that a new item is added to the list', async () => {
    await todo.add('Review test plan');
    await todo.expectTitles(['Review test plan']);
    await expect(todo.newTodo).toBeEmpty();
  });

  test('TC-UI-002 Verify that items keep the order in which they were added', async () => {
    await todo.add('Write test cases', 'Run regression', 'Share report');
    await todo.expectTitles(['Write test cases', 'Run regression', 'Share report']);
  });

  test('TC-UI-003 Verify that leading and trailing spaces are trimmed', async () => {
    await todo.add('   Update RTM   ');
    await todo.expectTitles(['Update RTM']);
  });

  test('TC-UI-004 Verify that an empty item is not added', async () => {
    await todo.add('');
    await expect(todo.items).toHaveCount(0);
  });

  test('TC-UI-005 Verify that special characters are shown as plain text', async () => {
    const text = '<b>Bold?</b> & "quotes" — ১২৩';
    await todo.add(text);
    await todo.expectTitles([text]);
  });
});

test.describe('Complete and filter', () => {
  test.beforeEach(async () => {
    await todo.add('Write test cases', 'Run regression', 'Share report');
  });

  test('TC-UI-006 Verify that completing an item updates the counter', async () => {
    await expect(todo.counter).toHaveText('3 items left');
    await todo.complete('Run regression');
    await expect(todo.item('Run regression')).toHaveClass(/completed/);
    await expect(todo.counter).toHaveText('2 items left');
  });

  test('TC-UI-007 Verify that the counter uses the singular for one item', async () => {
    await todo.complete('Write test cases');
    await todo.complete('Run regression');
    await expect(todo.counter).toHaveText('1 item left');
  });

  test('TC-UI-008 Verify that "Active" shows only open items', async () => {
    await todo.complete('Run regression');
    await todo.filter('Active');
    await todo.expectTitles(['Write test cases', 'Share report']);
  });

  test('TC-UI-009 Verify that "Completed" shows only completed items', async () => {
    await todo.complete('Run regression');
    await todo.filter('Completed');
    await todo.expectTitles(['Run regression']);
  });

  test('TC-UI-010 Verify that "Mark all as complete" completes every item', async () => {
    await todo.toggleAll.check();
    await expect(todo.counter).toHaveText('0 items left');
    await todo.toggleAll.uncheck();
    await expect(todo.counter).toHaveText('3 items left');
  });

  test('TC-UI-011 Verify that "Clear completed" removes only completed items', async () => {
    await expect(todo.clearCompleted).toBeHidden();
    await todo.complete('Share report');
    await todo.clearCompleted.click();
    await todo.expectTitles(['Write test cases', 'Run regression']);
    await expect(todo.clearCompleted).toBeHidden();
  });
});

test.describe('Edit and delete', () => {
  test.beforeEach(async () => {
    await todo.add('Write test cases', 'Run regression');
  });

  test('TC-UI-012 Verify that an item can be edited with a double click', async () => {
    await todo.edit('Run regression', 'Run full regression');
    await todo.expectTitles(['Write test cases', 'Run full regression']);
  });

  test('TC-UI-013 Verify that saving an empty edit deletes the item', async () => {
    await todo.edit('Run regression', '');
    await todo.expectTitles(['Write test cases']);
  });

  test('TC-UI-014 Verify that Escape cancels an edit', async () => {
    await todo.item('Run regression').dblclick();
    const editor = todo.item('Run regression').getByRole('textbox', { name: 'Edit' });
    await editor.fill('Should not be saved');
    await editor.press('Escape');
    await todo.expectTitles(['Write test cases', 'Run regression']);
  });

  test('TC-UI-015 Verify that an item can be deleted', async () => {
    await todo.remove('Write test cases');
    await todo.expectTitles(['Run regression']);
    await expect(todo.counter).toHaveText('1 item left');
  });
});

test.describe('Persistence and navigation', () => {
  test('TC-UI-016 Verify that items and their state remain after a page reload', async ({ page }) => {
    await todo.add('Write test cases', 'Run regression');
    await todo.complete('Write test cases');
    await page.reload();
    await todo.expectTitles(['Write test cases', 'Run regression']);
    await expect(todo.item('Write test cases')).toHaveClass(/completed/);
  });

  test('TC-UI-017 Verify that the selected filter is kept in the URL', async ({ page }) => {
    await todo.add('Write test cases');
    await todo.filter('Completed');
    await expect(page).toHaveURL(/#\/completed$/);
    await page.goBack();
    await expect(page).toHaveURL(/#\/$/);
  });
});
