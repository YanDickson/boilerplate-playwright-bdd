// Generated from: src/test/features/upload.feature
import { test } from "../../../../src/test/steps/support/page.fixture.ts";

test.describe('Automation Labs File Upload', () => {

  test('verify uploading a file', async ({ Given, When, Then, And, pages }) => { 
    await Given('I open the path "/file-upload.php"', null, { pages }); 
    await And('I wait for element "pageHeader" on page "FileUploadPage"', null, { pages }); 
    await And('I wait for element "pageHeader" on page "FileUploadPage" for 3000ms', null, { pages }); 
    await And('I wait for 3000ms', null, { pages }); 
    await And('I expect that element "pageHeader" on page "FileUploadPage" to match text "File Upload Demo"', null, { pages }); 
    await When('I upload files "sample-doc-0.pdf" to element "fileInput" on page "FileUploadPage"', null, { pages }); 
    await Then('I expect that element "fileInfo" on page "FileUploadPage" to contain text "Selected File: sample-doc-0.pdf & File Size"', null, { pages }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src/test/features/upload.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given I open the path \"/file-upload.php\"","stepMatchArguments":[{"group":{"start":11,"value":"path","children":[]}},{"group":{"start":17,"value":"/file-upload.php","children":[]}}]},{"pwStepLine":8,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"And I wait for element \"pageHeader\" on page \"FileUploadPage\"","stepMatchArguments":[{"group":{"start":20,"value":"pageHeader","children":[]}},{"group":{"start":41,"value":"FileUploadPage","children":[]}},{"group":{"children":[]},"parameterTypeName":"int"}]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And I wait for element \"pageHeader\" on page \"FileUploadPage\" for 3000ms","stepMatchArguments":[{"group":{"start":20,"value":"pageHeader","children":[]}},{"group":{"start":41,"value":"FileUploadPage","children":[]}},{"group":{"start":61,"value":"3000","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":10,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And I wait for 3000ms","stepMatchArguments":[{"group":{"start":11,"value":"3000","children":[]},"parameterTypeName":"int"}]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And I expect that element \"pageHeader\" on page \"FileUploadPage\" to match text \"File Upload Demo\"","stepMatchArguments":[{"group":{"start":23,"value":"pageHeader","children":[]}},{"group":{"start":44,"value":"FileUploadPage","children":[]}},{"group":{"children":[]}},{"group":{"start":75,"value":"File Upload Demo","children":[]}}]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I upload files \"sample-doc-0.pdf\" to element \"fileInput\" on page \"FileUploadPage\"","stepMatchArguments":[{"group":{"start":16,"value":"sample-doc-0.pdf","children":[]}},{"group":{"start":46,"value":"fileInput","children":[]}},{"group":{"start":66,"value":"FileUploadPage","children":[]}}]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then I expect that element \"fileInfo\" on page \"FileUploadPage\" to contain text \"Selected File: sample-doc-0.pdf & File Size\"","stepMatchArguments":[{"group":{"start":23,"value":"fileInfo","children":[]}},{"group":{"start":42,"value":"FileUploadPage","children":[]}},{"group":{"children":[]}},{"group":{"start":75,"value":"Selected File: sample-doc-0.pdf & File Size","children":[]}}]}]},
]; // bdd-data-end