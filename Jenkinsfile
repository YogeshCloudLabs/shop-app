// Pipeline stages are added one by one:
// 1 test, 2 SonarQube, 3 Trivy code scan, 4 build, 5 Trivy image scan,
// 6 push to ECR, 7 update tag in shop-gitops repo, 8 email result
pipeline {
  agent any
  options { timestamps() }
  stages {
    stage('Unit tests') {
      steps {
        sh 'for s in user product order; do (cd services/$s && npm test) || exit 1; done'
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
      steps { sh 'trivy fs --severity HIGH,CRITICAL --exit-code 1 services' }
    }
  }
}