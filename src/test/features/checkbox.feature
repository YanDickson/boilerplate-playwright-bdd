Feature: Automation Labs Checkbox

	Testing the Automation Labs application

	Scenario: Check and uncheck checkboxes
		Given I open the path "/checkbox.php"
    And I reload the page
    When I check element "enabledCheckDemo1" on page "CheckboxPage"
    And I check element "enabledCheckDemo2" on page "CheckboxPage"
    And I uncheck element "enabledCheckDemo2" on page "CheckboxPage"

    Then I expect that element "enabledCheckDemo1" on page "CheckboxPage" is checked
    And I expect that element "enabledCheckDemo2" on page "CheckboxPage" is not checked

    And I expect that element "disabledCheckDemo2" on page "CheckboxPage" is not enabled
    And I expect that element "enabledCheckDemo2" on page "CheckboxPage" is enabled

