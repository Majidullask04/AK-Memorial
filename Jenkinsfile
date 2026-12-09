pipeline {
    agent any

    stages {
        stage('Install') {
            steps {
                echo 'Installing frontend dependencies...'
                sh 'npm ci'
            }
        }
        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }
        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }
        stage('Serve check') {
            steps {
                sh 'python3 -m py_compile app.py'
            }
        }
    }
}
