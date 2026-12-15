// Keyword classifier: maps a question to one of the 4 CLF-C02 exam domains.
// 1 = Cloud Concepts, 2 = Security and Compliance, 3 = Cloud Technology and Services, 4 = Billing, Pricing, and Support
const RULES = {
  1: [
    [/well-architected|pillar|operational excellence|performance efficiency|sustainability/i, 5],
    [/cloud adoption framework|\bcaf\b|migration strateg|rehost|replatform|refactor|repurchase|retire|retain|\b6 rs\b|migration (?:phase|path)/i, 5],
    [/agility|economies of scale|stop guessing|go global in minutes|trade (?:capital|fixed)|benefits? of (?:the )?(?:aws )?cloud|advantages? of (?:the )?(?:aws )?cloud/i, 6],
    [/elasticity|elastic(?:ally)? (?:scal|resourc)|scalab|high(?:ly)? availab|fault[- ]toleran|economies of scale|go global|stop guessing capacity|resilien|disaster recovery/i, 3],
    [/benefits? of (?:the )?(?:aws )?cloud|advantages? of (?:the )?(?:aws )?cloud|cloud computing|on-premises|capex|capital expense|variable expense|operating expense|opex|design principle|loosely coupled|decouple|infrastructure as code|reliab/i, 3],
    [/horizontal(?:ly)? scal|vertical(?:ly)? scal|scale (?:out|up|in|down)|automation/i, 2],
  ],
  2: [
    [/shared responsibility|responsibility of (?:aws|the customer)|customer(?:'s)? responsib|aws(?:'s)? responsib/i, 6],
    [/\biam\b|identity and access|\bmfa\b|multi-factor|root user|access key|least privilege|\bsts\b|federat|single sign-on|\bsso\b|iam role|iam polic|permission/i, 5],
    [/encrypt|\bkms\b|key management|cloudhsm|secrets manager|certificate manager|\bacm\b|\bssl\b|\btls\b/i, 5],
    [/shield|\bwaf\b|guardduty|inspector|macie|security hub|detective|network firewall|firewall manager|ddos|penetration|vulnerabilit|malicious/i, 5],
    [/security group|network acl|\bnacl\b|\bsecurity\b|compliance|\bartifact\b|audit|cloudtrail|cognito|abuse|hipaa|pci|soc \d|gdpr|iso \d+|\bcredentials\b|data protection/i, 3],
  ],
  3: [
    [/\bec2\b|\bs3\b|lambda|\brds\b|dynamodb|\bvpc\b|route 53|cloudfront|\bebs\b|\befs\b|\belb\b|load balanc|auto scaling|elastic beanstalk|cloudformation|\bsns\b|\bsqs\b|redshift|aurora|elasticache|fargate|\becs\b|\beks\b|\becr\b|lightsail|snowball|snowmobile|snowcone|storage gateway|direct connect|\bvpn\b|global accelerator|athena|\bemr\b|kinesis|glue|quicksight|sagemaker|rekognition|polly|lex\b|comprehend|transcribe|translate|textract|\bcodedeploy\b|codecommit|codepipeline|codebuild|\bcli\b|\bsdk\b|management console|opsworks|systems manager|cloudwatch|aws config|\bamplify\b|\bapi gateway\b|step functions|eventbridge|\bworkspaces\b|appstream|\bglacier\b|\bfsx\b|neptune|documentdb|timestream|outposts|local zone|wavelength|edge location|availability zone|\bregion/i, 3],
    [/machine learning|artificial intelligence|\bai\b|database|storage|compute|serverless|container|content delivery|\bcdn\b|dns|data warehouse|object storage|block storage|file system|virtual server|migration service|\bdms\b|\bdatasync\b|transfer family/i, 2],
  ],
  4: [
    [/pricing|billing|\bbill\b|invoice|budget|reserved instance|\bspot instance|savings plan|\btco\b|total cost of ownership|free tier|volume discount|cost allocation|cost optimi/i, 5],
    [/\bprice|\bcost|on-demand|pay[- ]as[- ]you[- ]go|discount|\bcharge|\bcredit|pay for|spot\b/i, 2],
    [/support plan|business support|enterprise support|developer support|basic support|technical account manager|\btam\b|concierge|trusted advisor|cost explorer|cost and usage|cost allocation|consolidated billing|aws organizations|pricing calculator|\bcalculator\b|\bmarketplace\b|\bpartner\b|professional services|iq\b|aws support|health dashboard|personal health|\bsla\b|service level agreement|rightsiz/i, 6],
  ],
};

export function classify(q) {
  const correct = q.options.filter((o) => q.answer.includes(o.key)).map((o) => o.text).join(" ");
  const scores = { 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const [d, rules] of Object.entries(RULES))
    for (const [re, w] of rules) {
      if (re.test(q.question)) scores[d] += w * 1.5;
      if (re.test(correct)) scores[d] += w * 1.5;
      if (re.test(q.options.map((o) => o.text).join(" "))) scores[d] += w * 0.5;
    }
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (ranked[0][1] === 0) return { domain: 3, scores, weak: true };
  return { domain: Number(ranked[0][0]), scores, weak: ranked[0][1] - ranked[1][1] < 3 };
}
