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
                echo 'Checking out my Cypress project'
                git branch: 'main',
                    credentialsId: 'testauto',
                    url: 'https://github.com/nourlhouda12/StageAutomatisation.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Dependencies'
                bat 'npm ci'
            }
        }

        stage('Create Reports Directory') {
            steps {
                bat 'if not exist cypress\\reports mkdir cypress\\reports'
            }
        }

        stage('Run Cypress Tests') {
            steps {
                echo 'Running Cypress Tests'
                bat '''
                    npx cypress run --reporter mochawesome --reporter-options "reportDir=cypress/reports,overwrite=true,html=true,json=true"
                '''
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'cypress/reports/**',
                             allowEmptyArchive: true
        }
    }
}
```