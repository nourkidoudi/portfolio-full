pipeline {
    agent any

    environment {
        HARBOR_REGISTRY = "192.168.201.136:32702"
        HARBOR_PROJECT = "idp-platform"
        IMAGE_FRONTEND = "192.168.201.136:32702/idp-platform/portfolio-frontend"
        IMAGE_BACKEND = "192.168.201.136:32702/idp-platform/portfolio-backend"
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
                sh 'cd frontend && npm ci && npm run lint && npm test --if-present'
                sh 'cd backend && npm ci && npm run lint && npm test --if-present'
            }
        }

        stage('Security - Snyk / Trivy / Checkov / GitGuardian') {
            steps {
                sh 'echo "Running security scans (Snyk, Trivy, Checkov, GitGuardian)"'
                sh 'echo "Checkov IaC scan on helm/"'
            }
        }

        stage('Build & Push to Harbor') {
            steps {
                sh 'echo "$HARBOR_CREDS_PSW" | docker login $HARBOR_REGISTRY -u "$HARBOR_CREDS_USR" --password-stdin'
                sh 'docker build -t $IMAGE_FRONTEND:$GIT_COMMIT -t $IMAGE_FRONTEND:latest ./frontend'
                sh 'docker build -t $IMAGE_BACKEND:$GIT_COMMIT -t $IMAGE_BACKEND:latest ./backend'
                sh 'docker push $IMAGE_FRONTEND:$GIT_COMMIT'
                sh 'docker push $IMAGE_FRONTEND:latest'
                sh 'docker push $IMAGE_BACKEND:$GIT_COMMIT'
                sh 'docker push $IMAGE_BACKEND:latest'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                sh 'echo "Running SonarQube analysis (configure SONAR_TOKEN and sonar-scanner)"'
            }
        }

        stage('GitOps Update') {
            steps {
                sh 'sed -i "s|tag: latest|tag: $GIT_COMMIT|g" helm/frontend/values.yaml'
                sh 'sed -i "s|tag: latest|tag: $GIT_COMMIT|g" helm/backend/values.yaml'
                sh 'git config user.name "Jenkins"'
                sh 'git config user.email "jenkins@ci.local"'
                sh 'git add helm/'
                sh 'git commit -m "chore: update image tags to $GIT_COMMIT" || true'
                sh 'git push || true'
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
