import { Then } from "../support/page.fixture.js";
import expectVisible from "../../../pages/support/checks/check-visible.js";
import expectHaveText from "../../../pages/support/checks/check-have-text.js";
import expectContainText from "../../../pages/support/checks/check-contain-text.js";
import expectEnabled from "../../../pages/support/checks/check-enabled.js";
import expectChecked from "../../../pages/support/checks/check-element-checked.js";
import expectContainValue from "../../../pages/support/checks/check-value.js";
import expectAttached from "../../../pages/support/checks/check-attached.js";

Then(
  /^I expect that element "([^"]*)?" on page "([^"]*)?" is( not)* displayed$/,
  expectVisible,
);

Then(
  /^I expect that element "([^"]*)?" on page "([^"]*)?" to( not)* match text "([^"]*)?"$/,
  expectHaveText,
);

Then(
  /^I expect that element "([^"]*)?" on page "([^"]*)?" to( not)* contain text "([^"]*)?"$/,
  expectContainText,
);

Then(
  /^I expect that element "([^"]*)?" on page "([^"]*)?" is( not)* enabled$/,
  expectEnabled,
);

Then(
  /^I expect that element "([^"]*)?" on page "([^"]*)?" is( not)* existing$/,
  expectAttached,
);

Then(
  /^I expect that element "([^"]*)?" on page "([^"]*)?" is( not)* checked$/,
  expectChecked,
);

Then(
  /^I expect that input field "([^"]*)?" on page "([^"]*)?" to( not)* contain value "([^"]*)?"$/,
  expectContainValue,
);
