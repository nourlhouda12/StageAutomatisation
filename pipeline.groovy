
pipeline {
    agent any

    environment {
        NODE_HOME = 'C:\\Program Files\\nodejs'
        PATH = "${env.PATH};${NODE_HOME}"
    }

    stages {

        stage('Verify Environment') {
            steps {
                echo 'Verifying Environment'
                bat 'node -v'
                bat 'npm -v'
                bat 'git --version'
            }
        }

        stage('Checkout Code') {
            steps {
                echo 'Checking out code from Github...'

                checkout([
                    $class: 'GitSCM',
                    branches: [[name: '*/main']],
                    userRemoteConfigs: [[
                        url: 'https://github.com/nourlhouda12/StageAutomatisation.git',
                        credentialsId: 'testauto'
                    ]]
                ])
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Dependencies'
                bat 'npm install'
            }
        }

        stage('Create Reports Directories') {
            steps {
                bat '''
                    if exist "cypress/reports" rmdir /s /q "cypress/reports"
                    mkdir "cypress/reports"
                '''
            }
        }

        stage('Run Cypress Tests') {
            steps {
                echo 'Running Cypress Tests'

                bat '''
                    call npx cypress run --headless --browser chrome --reporter mochawesome --reporter-options "reportDir=cypress/reports,overwrite=false,html=false,json=true"

                    set "CYPRESS_EXIT=%ERRORLEVEL%"

                    call npx mochawesome-merge "cypress/reports/*.json" -o cypress/reports/report.json

                    call npx marge cypress/reports/report.json --reportDir cypress/reports --reportFilename Rapport_Complet

                    exit /b %CYPRESS_EXIT%
                '''
            }
        }
    }

    post {
        always {
            echo 'Archiving Test Reports'

            archiveArtifacts artifacts: 'cypress/reports/**/*',
                             allowEmptyArchive: true
        }
    }
}
