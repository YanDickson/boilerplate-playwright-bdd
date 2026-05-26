// Generated from: src/test/features/checkbox.feature
import { test } from "../../../../src/test/steps/support/page.fixture.ts";

test.describe('Automation Labs Checkbox', () => {

  test('Check and uncheck checkboxes', async ({ Given, When, Then, And, pages }) => { 
    await Given('I open the path "/checkbox.php"', null, { pages }); 
    await And('I reload the page', null, { pages }); 
    await When('I check element "enabledCheckDemo1" on page "CheckboxPage"', null, { pages }); 
    await And('I check element "enabledCheckDemo2" on page "CheckboxPage"', null, { pages }); 
    await And('I uncheck element "enabledCheckDemo2" on page "CheckboxPage"', null, { pages }); 
    await Then('I expect that element "enabledCheckDemo1" on page "CheckboxPage" is checked', null, { pages }); 
    await And('I expect that element "enabledCheckDemo2" on page "CheckboxPage" is not checked', null, { pages }); 
    await And('I expect that element "disabledCheckDemo2" on page "CheckboxPage" is not enabled', null, { pages }); 
    await And('I expect that element "enabledCheckDemo2" on page "CheckboxPage" is enabled', null, { pages }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src/test/features/checkbox.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given I open the path \"/checkbox.php\"","stepMatchArguments":[{"group":{"start":11,"value":"path","children":[]}},{"group":{"start":17,"value":"/checkbox.php","children":[]}}]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"And I reload the page","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I check element \"enabledCheckDemo1\" on page \"CheckboxPage\"","stepMatchArguments":[{"group":{"start":2,"value":"check","children":[]}},{"group":{"start":17,"value":"enabledCheckDemo1","children":[]}},{"group":{"start":45,"value":"CheckboxPage","children":[]}}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I check element \"enabledCheckDemo2\" on page \"CheckboxPage\"","stepMatchArguments":[{"group":{"start":2,"value":"check","children":[]}},{"group":{"start":17,"value":"enabledCheckDemo2","children":[]}},{"group":{"start":45,"value":"CheckboxPage","children":[]}}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And I uncheck element \"enabledCheckDemo2\" on page \"CheckboxPage\"","stepMatchArguments":[{"group":{"start":2,"value":"uncheck","children":[]}},{"group":{"start":19,"value":"enabledCheckDemo2","children":[]}},{"group":{"start":47,"value":"CheckboxPage","children":[]}}]},{"pwStepLine":12,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then I expect that element \"enabledCheckDemo1\" on page \"CheckboxPage\" is checked","stepMatchArguments":[{"group":{"start":23,"value":"enabledCheckDemo1","children":[]}},{"group":{"start":51,"value":"CheckboxPage","children":[]}},{"group":{"children":[]}}]},{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And I expect that element \"enabledCheckDemo2\" on page \"CheckboxPage\" is not checked","stepMatchArguments":[{"group":{"start":23,"value":"enabledCheckDemo2","children":[]}},{"group":{"start":51,"value":"CheckboxPage","children":[]}},{"group":{"start":67,"value":" not","children":[]}}]},{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And I expect that element \"disabledCheckDemo2\" on page \"CheckboxPage\" is not enabled","stepMatchArguments":[{"group":{"start":23,"value":"disabledCheckDemo2","children":[]}},{"group":{"start":52,"value":"CheckboxPage","children":[]}},{"group":{"start":68,"value":" not","children":[]}}]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And I expect that element \"enabledCheckDemo2\" on page \"CheckboxPage\" is enabled","stepMatchArguments":[{"group":{"start":23,"value":"enabledCheckDemo2","children":[]}},{"group":{"start":51,"value":"CheckboxPage","children":[]}},{"group":{"children":[]}}]}]},
]; // bdd-data-end