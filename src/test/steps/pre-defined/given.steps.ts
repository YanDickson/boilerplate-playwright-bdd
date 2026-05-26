import { Given } from "../support/page.fixture.js";
import openWebsite from "../../../pages/support/actions/open-website.js";

Given(/^I open the (url|path) "([^"]*)?"$/, openWebsite);
