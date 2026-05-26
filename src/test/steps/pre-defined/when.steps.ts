import { When } from "../support/page.fixture.js";
import fillInputField from "../../../pages/support/actions/fill-input-text.js";
import clickElement from "../../../pages/support/actions/click-element.js";
import uploadFiles from "../../../pages/support/actions/upload-files.js";
import checkElement from "../../../pages/support/actions/check-uncheck-element.js";
import selectOptions from "../../../pages/support/actions/select-options.js";

When(
  /^I fill "([^"]*)?" to the inputfield "([^"]*)?" on page "([^"]*)?"$/,
  fillInputField,
);

When(
  /^I (click|doubleclick) on the element "([^"]*)?" on page "([^"]*)?"$/,
  clickElement,
);

When(/^I (check|uncheck) element "([^"]*)?" on page "([^"]*)?"$/, checkElement);

When(
  /^I upload files "([^"]*)?" to element "([^"]*)?" on page "([^"]*)?"$/,
  uploadFiles,
);

When(
  /^I select (option|options) "([^"]*)?" from element "([^"]*)?" on page "([^"]*)?"$/,
  selectOptions,
);
