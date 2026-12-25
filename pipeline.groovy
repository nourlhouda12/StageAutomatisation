
pipeline {
    agent any

    environment {
        NODE_HOME = 'C:\\Program Files\\nodejs'
        PATH = "${env.PATH};${NODE_HOME}"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'testauto',
                    url: 'https://github.com/nourlhouda12/StageAutomatisation.git'
            }
        }

        stage('Install') {
            steps {
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                bat '''
                    if exist cypress\\reports rmdir /s /q cypress\\reports
                    mkdir cypress\\reports

                    npx cypress run --browser chrome --reporter mochawesome --reporter-options "reportDir=cypress/reports,overwrite=true,html=true,json=true"
                '''
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'cypress/reports/**/*',
                             allowEmptyArchive: true
        }
    }
}
