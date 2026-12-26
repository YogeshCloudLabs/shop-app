// Pipeline stages are added one by one:
// 1 test, 2 SonarQube, 3 Trivy code scan, 4 build, 5 Trivy image scan,
// 6 push to ECR, 7 update tag in shop-gitops repo, 8 email result
pipeline {
  agent any
  stages {
    stage('Placeholder') {
      steps { echo 'Pipeline will be built in the next stage' }
    }
  }
}
