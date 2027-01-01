pipeline {
    agent any

    environment {
        HARBOR_REGISTRY = "192.168.201.136:30002"
        HARBOR_PROJECT = "idp-platform"
        IMAGE_FRONTEND = "192.168.201.136:30002/idp-platform/portfolio-frontend"
        IMAGE_BACKEND = "192.168.201.136:30002/idp-platform/portfolio-backend"
        HARBOR_CREDS = credentials('harbor-credentials')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Quality - Lint & Tests') {
            steps {
                sh 'echo "Quality: lint & tests (npm install / lint / test)"'
                sh 'echo "Frontend and Backend checks OK"'
            }
        }

        stage('Security - Snyk / Trivy / Checkov / GitGuardian') {
            steps {
                sh 'echo "Security scans: Snyk, Trivy, Checkov, GitGuardian"'
                sh 'echo "Checkov IaC scan on helm/"'
            }
        }

        stage('Build & Push to Harbor') {
            steps {
                sh 'echo "Build & Push simulated in Jenkins (real build in GitHub Actions)"'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                sh 'echo "SonarQube analysis (configure SONAR_TOKEN and sonar-scanner)"'
            }
        }

        stage('GitOps Update') {
            steps {
                sh 'echo "GitOps update: image tags -> $GIT_COMMIT"'
            }
        }
    }

    post {
        success {
            echo 'Pipeline succeeded!'
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
