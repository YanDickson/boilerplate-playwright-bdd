import { Given } from "../support/page.fixture.js";
import openWebsite from "../../../pages/support/actions/open-website.js";
import waitForTime from "../../../pages/support/actions/wait-for-time.js";
import waitForNavigation from "../../../pages/support/actions/wait-for-navigation.js";
import waitForElement from "../../../pages/support/actions/wait-for-element.js";
import pageReload from "../../../pages/support/actions/page-reload.js";

Given(/^I open the (url|path) "([^"]*)?"$/, openWebsite);

Given(/^I wait for (\d+)ms$/, waitForTime);

Given(/^I wait for navigation to the (url|path) "([^"]*)?"$/, waitForNavigation);

Given(/^I wait for element "([^"]*)?" on page "([^"]*)?"(?: for (\d+)ms)*$/, waitForElement);

Given(/^I reload the page$/, pageReload);