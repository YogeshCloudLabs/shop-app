pipeline {
  agent any
  options { timestamps() }
  environment {
    AWS_REGION = 'ap-south-1'
    REGISTRY   = '240704557174.dkr.ecr.ap-south-1.amazonaws.com'
    SERVICES   = 'user product order'
    TAG        = "${env.BUILD_NUMBER}"
  }
  stages {
    stage('Unit tests') {
      steps {
        sh 'for s in $SERVICES; do (cd services/$s && npm test) || exit 1; done'
      }
    }
    stage('SonarQube analysis and quality gate') {
      steps {
        script {
          def scannerHome = tool 'sonar-scanner'
          withSonarQubeEnv('sonarqube') {
            sh "${scannerHome}/bin/sonar-scanner -Dsonar.qualitygate.wait=true -Dsonar.qualitygate.timeout=300"
          }
        }
      }
    }
    stage('Trivy code scan') {
      steps { sh 'trivy fs --scanners vuln,secret --severity HIGH,CRITICAL --exit-code 1 services' }
    }
    stage('Docker build') {
      steps {
        sh 'for s in $SERVICES; do docker build -t $REGISTRY/shop/$s:$TAG services/$s || exit 1; done'
      }
    }
    stage('Trivy image scan') {
      steps {
        sh 'for s in $SERVICES; do trivy image --severity CRITICAL --ignore-unfixed --exit-code 1 $REGISTRY/shop/$s:$TAG || exit 1; done'
      }
    }
    stage('Push to ECR') {
      steps {
        sh '''
          aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $REGISTRY
          for s in $SERVICES; do docker push $REGISTRY/shop/$s:$TAG || exit 1; done
        '''
      }
    }
  }
  post {
    always { sh 'docker image prune -f || true' }
  }
}