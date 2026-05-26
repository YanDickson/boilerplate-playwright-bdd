Feature: Automation Labs Form

	Testing the Automation Labs application

	Scenario: Fill out form and submit form
		Given I open the path "/form.php"
		And I wait for navigation to the path "/form.php"
		When I fill "Judy" to the inputfield "firstNameInput" on page "FormPage"
		And I expect that input field "firstNameInput" on page "FormPage" to contain value "Judy"
		And I fill "Lyndsey" to the inputfield "middleNameInput" on page "FormPage"
		And I fill "Musgrave" to the inputfield "lastNameInput" on page "FormPage"
		And I fill "JudyLMusgrave@email.com" to the inputfield "emailInput" on page "FormPage"
		And I fill "Aex3iomohn" to the inputfield "passwordInput" on page "FormPage"
		And I fill "123 Test Avenue" to the inputfield "addressTextArea" on page "FormPage"
		And I fill "Test City" to the inputfield "cityInput" on page "FormPage"
		And I fill "AL" to the inputfield "stateInput" on page "FormPage"
		And I fill "1234" to the inputfield "pinCodeInput" on page "FormPage"
		And I expect that input field "pinCodeInput" on page "FormPage" to not contain value "342"
		And I click on the element "submitButton" on page "FormPage"
		Then I expect that element "formMessage" on page "FormPage" is displayed
		And I expect that element "formMessage" on page "FormPage" to match text "Form submitted successfully"
		And I expect that element "formMessage" on page "FormPage" to not match text "Form successfully"
		And I expect that element "formMessage" on page "FormPage" to contain text "successfully"
		And I expect that element "formMessage" on page "FormPage" to not contain text "congrats"
