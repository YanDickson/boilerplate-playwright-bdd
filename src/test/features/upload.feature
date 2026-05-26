Feature: Automation Labs File Upload

	Testing the Automation Labs application

	Scenario: verify uploading a file
		Given I open the path "/file-upload.php"
    And I wait for element "pageHeader" on page "FileUploadPage"
    And I wait for element "pageHeader" on page "FileUploadPage" for 3000ms
    And I wait for 3000ms
    And I expect that element "pageHeader" on page "FileUploadPage" to match text "File Upload Demo"
    When I upload files "sample-doc-0.pdf" to element "fileInput" on page "FileUploadPage"
    Then I expect that element "fileInfo" on page "FileUploadPage" to contain text "Selected File: sample-doc-0.pdf & File Size" 
    