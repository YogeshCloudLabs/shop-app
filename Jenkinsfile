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
        stage('Update GitOps repo') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'github-gitops',
                         usernameVariable: 'GIT_USER', passwordVariable: 'GIT_TOKEN')]) {
          sh '''
            rm -rf gitops
            git clone https://$GIT_USER:$GIT_TOKEN@github.com/YogeshCloudLabs/shop-gitops.git gitops
            cd gitops
            for s in $SERVICES; do
              sed -i "s|^  tag: .*|  tag: '$TAG'|" apps/$s/values.yaml
            done
            git config user.email "jenkins@shop.local"
            git config user.name "jenkins"
            git add apps
            git commit -m "Update image tags to build $TAG" || echo "nothing to commit"
            git push origin main
          '''
        }
      }
    }
  }
  post {
    always { sh 'docker image prune -f || true' }
  }
}